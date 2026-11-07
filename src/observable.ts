import { Signal } from "signal-polyfill";

import type { AutoObservableOptions, MakeAutoObservable } from "./types.js";

const SCHEMA = Symbol("classy_schema");
const INSTANCE_SIGNALS = Symbol("classy_instance_signals");

type PropertyKind = "state" | "computed" | "action";

interface PropertyMeta {
  kind: PropertyKind;
  descriptor?: PropertyDescriptor;
}

interface StoreSchema {
  props: Record<string, PropertyMeta>;
}

type ConstructorWithSchema = (new (...args: any[]) => object) & {
  [SCHEMA]?: StoreSchema;
};

type SignalMap = Map<string, Signal.State<any> | Signal.Computed<any>>;

export const makeAutoObservable: MakeAutoObservable = <T extends object>(
  target: T,
  options?: AutoObservableOptions<T>
): T => {
  const constructor = target.constructor as ConstructorWithSchema;
  const schema = getOrCreateSchema(constructor, target);
  const instanceSignals = getOrCreateInstanceSignals(target);

  for (const [field, meta] of Object.entries(schema.props) as [keyof T, any]) {

    //if (options?.overrides?.[field] === false) continue;

    if (instanceSignals.has(field as any)) continue;

    applyPropertyTransformation(target, field as any, meta, instanceSignals);
  }

  return target;
};

const getOrCreateSchema(constructor, target)=>{

}

const getOrCreateInstanceSignals(target)=>{

}


const applyPropertyTransformation(target,field,meta,instanceSignals)=>{

}
