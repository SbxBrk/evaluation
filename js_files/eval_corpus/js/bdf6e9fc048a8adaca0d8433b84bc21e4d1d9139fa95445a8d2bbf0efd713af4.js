
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-6.65543029116578,1.0,2.2250738585072014e-308,3.610800777570144e+306,-461.3572250481212];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    const v5 = arguments.constructor;
FuzzerInjectionPoint(6);
    arguments[C1] = v0;
FuzzerInjectionPoint(7);
    new Uint8Array(268435439);
FuzzerInjectionPoint(8);
    v5.seal(arguments);
FuzzerInjectionPoint(9);
    return Uint8Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2(C1);