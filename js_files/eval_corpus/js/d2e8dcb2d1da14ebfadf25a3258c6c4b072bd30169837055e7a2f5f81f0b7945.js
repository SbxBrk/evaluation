
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Float32Array.from("mF2z")[3];
FuzzerInjectionPoint(2);
const v6 = [536870888,-12,-4294967296];
FuzzerInjectionPoint(3);
v6[3] = v3;
FuzzerInjectionPoint(4);
v6["10"] >>>= undefined;
FuzzerInjectionPoint(5);
const v9 = new Uint32Array(3127);
FuzzerInjectionPoint(6);
v9.set(v6);
FuzzerInjectionPoint(7);