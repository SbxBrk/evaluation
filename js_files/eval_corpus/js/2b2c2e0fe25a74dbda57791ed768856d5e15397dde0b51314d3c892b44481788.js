
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(3);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(4);
        function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
            class C6 {

            }
FuzzerInjectionPoint(7);
            function f7() {
FuzzerInjectionPoint(8);
                const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
                for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(10);
                    /0s4L/usy.toString(v8, v9);
FuzzerInjectionPoint(11);
                    function F12() {
FuzzerInjectionPoint(12);
                        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
                    }
FuzzerInjectionPoint(14);
                    function f14() {
FuzzerInjectionPoint(15);
                        return F12;
FuzzerInjectionPoint(16);
                    }
FuzzerInjectionPoint(17);
                    f14.arguments = f14;
FuzzerInjectionPoint(18);
                    C6.a = v9;
FuzzerInjectionPoint(19);
                    const v15 = [1073741825,9007199254740990,11265,60010,-57160,1000,3,0];
FuzzerInjectionPoint(20);
                    try { v15.every(); } catch (e) {}
FuzzerInjectionPoint(21);
                }
FuzzerInjectionPoint(22);
                return f0;
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
            f7();
FuzzerInjectionPoint(25);
            f7();
FuzzerInjectionPoint(26);
            return f2;
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        f2();
FuzzerInjectionPoint(29);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(30);
        f2();
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    return f0;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f0.apply(f0, f0, f0, f0, f0);
FuzzerInjectionPoint(35);
f0();
FuzzerInjectionPoint(36);
f0();