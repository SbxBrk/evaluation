
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([-Infinity,-2.0,-1.4814851536634622e+308,-3.509870117788589,-1e-15,3.907213808594161,417.3651171960855,3.0,-1e-15,-2.0]).at();
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return v2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = new ArrayBuffer(16, { maxByteLength: 3777 });
FuzzerInjectionPoint(6);
const v10 = new Float64Array(v8);
FuzzerInjectionPoint(7);
v10.toString = f3;
FuzzerInjectionPoint(8);
v10[1] = v10;
FuzzerInjectionPoint(9);
new Float32Array(v10);
FuzzerInjectionPoint(10);