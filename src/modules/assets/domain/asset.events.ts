// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export const ASSET_CREATED = 'asset.created';

export class AssetCreatedEvent {
  constructor(
    readonly assetId: string,
    readonly symbol: string,
  ) {}
}
