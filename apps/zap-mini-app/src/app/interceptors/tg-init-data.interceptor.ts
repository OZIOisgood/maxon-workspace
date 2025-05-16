import { HttpInterceptorFn } from '@angular/common/http';
import { retrieveRawInitData } from '@telegram-apps/sdk';

const TG_INIT_DATA_PREFIX = 'tma';

export const tgInitDataInterceptor: HttpInterceptorFn = (req, next) => {
  const initDataRaw = retrieveRawInitData();

  return next(
    initDataRaw
      ? req.clone({
          setHeaders: {
            Authorization: `${TG_INIT_DATA_PREFIX} ${initDataRaw}`,
          },
        })
      : req
  );
};
