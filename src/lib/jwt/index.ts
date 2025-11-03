import { jwtDecode, type JwtPayload } from 'jwt-decode';

export function checkIsJwtExpires(
  accessToken: string,
  secondsGap = 0,
): boolean {
  const { exp = 0 } = jwtDecode<JwtPayload>(accessToken);

  const expiresAt_ms = (exp - secondsGap) * 1000;
  const currentTime_ms = Date.now();

  return currentTime_ms >= expiresAt_ms;
}
