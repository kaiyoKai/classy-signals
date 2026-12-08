import { Signal } from "signal-polyfill";

type SignalMap = Map<string, Signal.State<any> | Signal.Computed<any>>;
type PropertyKind = "state" | "computed" | "action"; //| "effect" ?;

export function makeAutoObservable<T extends object>(
  target: T,
  overrides?: { [K in keyof T]?: boolean },
  //options?,
): T {
  applyPropertyTransformation(target, overrides);
  return target;
}

function applyPropertyTransformation<T extends object>(
  target: T,
  overrides?: { [K in keyof T]?: boolean },
) {
  const propDescriptors = Object.getOwnPropertyDescriptors(target);
  console.log("--------------------------");
  console.log("-------Propsbefore---------------");
  console.log("--------------------------");
  console.log(propDescriptors);
  console.log("--------------------------");
  console.log("--------------------------");
  console.log("--------------------------");

  for (const [key, desc] of Object.entries(propDescriptors)) {
    if (overrides?.[key as keyof T] === false) continue;
    if (typeof desc.value !== "function" && desc.value !== undefined) {
      const signal = new Signal.State(desc.value);
      Object.defineProperty(target, key, {
        get() {
          return signal.get();
        },
        set(v) {
          signal.set(v);
        },
        enumerable: true,
        configurable: true,
      });
    }
    console.log("--------------------------");
    console.log("--------------------------");
    console.log("--------------------------");
    // Getter/Computed

    const protype = Object.getPrototypeOf(target);
    const protypePropDescriports = Object.getOwnPropertyDescriptors(protype);

    console.log("--------------------------");
    console.log("-------PrototypeProps---------------");
    console.log("--------------------------");
    console.log(protypePropDescriports);
    console.log("--------------------------");
    console.log("--------------------------");
    console.log("--------------------------");

    for (const [key, desc] of Object.entries(protypePropDescriports)) {
      if (typeof desc.get === "function") {
        console.log("------");
        console.log(desc.value);
        console.log("------");
        const computed = new Signal.Computed(desc.get);
        Object.defineProperty(target, key, {
          get() {
            return computed.get();
          },
          enumerable: true,
          configurable: true,
        });
        desc.get.bind(target);
      }
    }

    console.log("--------------------------");
    console.log("-------PropsAfter---------------");
    console.log("--------------------------");
    const propsAfter = Object.getOwnPropertyDescriptors(target);
    console.log(propsAfter);

    return target;
  }
}
