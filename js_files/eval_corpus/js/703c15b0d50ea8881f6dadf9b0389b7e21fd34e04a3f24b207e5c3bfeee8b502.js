
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];
FuzzerInjectionPoint(2);
const v2 = [348.8277428642059];
FuzzerInjectionPoint(3);
v2[0] = v2;
FuzzerInjectionPoint(4);
const v3 = [-1000000.0,1.0,NaN,-1.7976931348623157e+308,1e-15,-566.6526311815971,-1000000000.0];
FuzzerInjectionPoint(5);
function F4(a6, a7) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(9);
    a11.push(402004024);
FuzzerInjectionPoint(10);
    return { __proto__: v2 };
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f8(v3, F4, v2);
FuzzerInjectionPoint(13);
f8(v1, v2, v2);
FuzzerInjectionPoint(14);