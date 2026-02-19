
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
let v1 = 153;
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    const v6 = new Float32Array(Uint32Array);
FuzzerInjectionPoint(6);
    const v9 = ([11,-46062,11,8402])[3701] ?? v6;
FuzzerInjectionPoint(7);
    v9[2] = v9;
FuzzerInjectionPoint(8);
    try { arguments(); } catch (e) {}
FuzzerInjectionPoint(9);
    v1 >>>= arguments;
FuzzerInjectionPoint(10);
    return C0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
f4().valueOf;