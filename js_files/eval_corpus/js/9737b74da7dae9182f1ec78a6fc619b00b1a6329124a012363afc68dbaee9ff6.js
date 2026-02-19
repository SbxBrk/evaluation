
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Date();
FuzzerInjectionPoint(2);
function F3(a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v7 = [27100,3260,5];
FuzzerInjectionPoint(5);
    function f8() {
FuzzerInjectionPoint(6);
        function f9(a10) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        if (!(v7 == f8)) {
FuzzerInjectionPoint(9);
            a = f9;
FuzzerInjectionPoint(10);
            const v14 = new WeakSet();
FuzzerInjectionPoint(11);
            function f15(a16, a17) {
FuzzerInjectionPoint(12);
                const v18 = {

                    f: WeakSet,

                    e: v14,

                    [a16]: a16,

                    d: WeakSet,

                    [v14]: a17,

                    c: v14,

                    h: a16,

                    [a17]: v14,

                    b: v14,

                    g: a16,

                    ...a17,

                };
FuzzerInjectionPoint(25);
                return v18;
FuzzerInjectionPoint(26);
            }
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        return F3;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    f8();
FuzzerInjectionPoint(31);
    f8();
FuzzerInjectionPoint(32);
    %OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(33);
    f8();
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
new F3(F3, F3);
FuzzerInjectionPoint(36);
new F3();
FuzzerInjectionPoint(37);
function F24(a26, a27) {
FuzzerInjectionPoint(38);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
function f28() {
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
F24.toString = f28;