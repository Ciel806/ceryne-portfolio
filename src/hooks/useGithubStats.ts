import { useCallback, useEffect, useRef, useState } from 'react';
import {
  FALLBACK_GITHUB_PROFILE,
  FALLBACK_GITHUB_REPOS,
  GithubProfileData,
  GithubRepoData,
} from '../data/portfolio';

interface UseGithubStatsResult {
  profile: GithubProfileData;
  repos: GithubRepoData[];
  isLoading: boolean;
  isLive: boolean;
  lastSynced: string | null;
  refresh: () => void;
}

export function useGithubStats(username: string): UseGithubStatsResult {
  const [profile, setProfile] = useState<GithubProfileData>(FALLBACK_GITHUB_PROFILE);
  const [repos, setRepos] = useState<GithubRepoData[]>(FALLBACK_GITHUB_REPOS);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLive, setIsLive] = useState<boolean>(false);
  const [lastSynced, setLastSynced] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const fetchData = useCallback(async () => {
    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    setIsLoading(true);
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        }),
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        }),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error('GitHub API rate limit or unavailable');
      }

      const userData = (await userRes.json()) as GithubProfileData;
      const reposData = (await reposRes.json()) as GithubRepoData[];

      if (!controller.signal.aborted) {
        setProfile({
          login: userData.login,
          name: userData.name || userData.login,
          bio: userData.bio || FALLBACK_GITHUB_PROFILE.bio,
          public_repos: userData.public_repos,
          followers: userData.followers,
          following: userData.following,
          html_url: userData.html_url,
          avatar_url: userData.avatar_url,
        });

        if (Array.isArray(reposData) && reposData.length > 0) {
          setRepos(reposData);
        }
        setIsLive(true);
        setLastSynced(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      }
    } catch (error) {
      if ((error as Error).name !== 'AbortError') {
        setProfile(FALLBACK_GITHUB_PROFILE);
        setRepos(FALLBACK_GITHUB_REPOS);
        setIsLive(false);
        setLastSynced(null);
      }
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
      }
    }
  }, [username]);

  useEffect(() => {
    fetchData();
    return () => {
      abortRef.current?.abort();
    };
  }, [fetchData]);

  return { profile, repos, isLoading, isLive, lastSynced, refresh: fetchData };
}
