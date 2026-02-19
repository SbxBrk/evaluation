
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-0.0,-1000000.0,-1.0,2.2250738585072014e-308,-1.7656697551093519,-1000000000.0,-3.0,-2.2250738585072014e-308,0.11318634855975895];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v4 = v2.__proto__;
FuzzerInjectionPoint(4);
    try { v4.map(f3, v4, v4, v4); } catch (e) {}
FuzzerInjectionPoint(5);
    const v12 = {

        [1.1820384570170503](a7, a8, a9, a10) {
FuzzerInjectionPoint(7);
            [this,10n,v4];
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return 10n;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();