
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
const v4 = [NaN,8.18141496258454,-1.7976931348623157e+308,0.715519660847025];
FuzzerInjectionPoint(4);
const v7 = new Uint8Array(1073741823);
FuzzerInjectionPoint(5);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
    arguments[1816] = a10;
FuzzerInjectionPoint(7);
    arguments[1816] = arguments;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f8(1073741823, v7, f8, C3, v4, v4);