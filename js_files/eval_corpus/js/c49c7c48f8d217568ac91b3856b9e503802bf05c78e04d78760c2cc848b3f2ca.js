
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3.231577034741564,567020.2054678896,-2.2250738585072014e-308,-7.33069398927237,-1.7976931348623157e+308];
FuzzerInjectionPoint(2);
const v4 = new SharedArrayBuffer(21);
FuzzerInjectionPoint(3);
const v6 = new Float32Array(v4, v0, 1);
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f8() {
FuzzerInjectionPoint(8);
    return v6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f7[Symbol.species] = f8;
FuzzerInjectionPoint(11);
v6.constructor = f7;
FuzzerInjectionPoint(12);
v6.slice();
FuzzerInjectionPoint(13);