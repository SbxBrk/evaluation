
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
            const v6 = new Float64Array(144, v3, v3);
FuzzerInjectionPoint(6);
            v6[9] = 144;
FuzzerInjectionPoint(7);
            function f7(a8) {
FuzzerInjectionPoint(8);
                return a8;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return this;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f2();
FuzzerInjectionPoint(14);
    f2();
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
    [{ 1073741825: -1.6992212676582271e+308 }];
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
new F0();
FuzzerInjectionPoint(19);
new F0();
FuzzerInjectionPoint(20);