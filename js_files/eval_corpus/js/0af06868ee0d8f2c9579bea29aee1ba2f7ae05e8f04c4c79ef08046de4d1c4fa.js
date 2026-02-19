
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([-Infinity,-2.0,-1.4814851536634622e+308,-3.509870117788589,-1e-15,3.907213808594161,417.3651171960855,3.0,-1e-15,-2.0]).at(Float32Array);
FuzzerInjectionPoint(2);
const v3 = [-869562848,43961,3,-6,1000,9007199254740991,10];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v3.valueOf = f4;
FuzzerInjectionPoint(7);
([26456,-154207192,2,44702,268435456,1433890869,55433]).includes(Float32Array, v3);
FuzzerInjectionPoint(8);