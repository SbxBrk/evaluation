
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(3499, { maxByteLength: 65537 });
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    return ![4,-61572,9,1957989437,1073741824,128,-2] || 4294967295;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v11 = new Float64Array(v4);
FuzzerInjectionPoint(6);
v11.toString = f5;
FuzzerInjectionPoint(7);
v11[235] = v11;
FuzzerInjectionPoint(8);
new Int32Array(v11);
FuzzerInjectionPoint(9);