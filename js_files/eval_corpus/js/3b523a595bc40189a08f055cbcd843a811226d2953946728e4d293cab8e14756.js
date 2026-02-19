
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [NaN,8.18141496258454,-1.7976931348623157e+308,0.715519660847025];
FuzzerInjectionPoint(4);
const v4 = new Uint8Array(1073741823);
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    arguments[1816] = arguments;
FuzzerInjectionPoint(7);
    return v1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f5(1073741823, v4, f5, C0, v1, v1);