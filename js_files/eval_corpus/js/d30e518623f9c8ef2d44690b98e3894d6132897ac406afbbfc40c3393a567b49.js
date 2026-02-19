
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[5,-42059,2033556979,-14,2,4096,-2147483649,9223372036854775807,-2,4294967295];
FuzzerInjectionPoint(2);
[1.5951608096951453e+308,Infinity,0.4804232096459048,-1.7976931348623157e+308];
FuzzerInjectionPoint(3);
function* f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(4);
    yield a9;
FuzzerInjectionPoint(5);
    yield 8.862371043647107e+307;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v13 = f6(8.862371043647107e+307, f6, 8.862371043647107e+307);
FuzzerInjectionPoint(8);
try { v13.return(); } catch (e) {}
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(10);
f6(1e-15, 8.862371043647107e+307);
FuzzerInjectionPoint(11);