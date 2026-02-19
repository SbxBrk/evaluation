
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([1.2325838139559756e+308,0.9166307961384585,1000000000.0,-0.0,-1.7976931348623157e+308,1000.0,-2.0,3.1195258958106016e+307]).at();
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