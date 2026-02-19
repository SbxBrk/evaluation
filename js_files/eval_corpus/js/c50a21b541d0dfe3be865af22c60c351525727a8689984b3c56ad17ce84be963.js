
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1,-20764];

const v1 = [-20908,0,-1452974956];

let v2 = 0;

for (let i = 0; i < 10; i++) {

    Object.defineProperty(v1, 65536, { writable: true, configurable: true, value: v2 });

    v0[v1] ??= v2;

    v1.length |= v2;

    v2++;

}