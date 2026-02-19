
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C2 {

        constructor(a4, a5) {
FuzzerInjectionPoint(4);
            class C6 {

            }
FuzzerInjectionPoint(6);
            function f7(a8) {
FuzzerInjectionPoint(7);
                return a8;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            C6.toString = f7;
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    const v9 = new C2(C2, C2);
FuzzerInjectionPoint(13);
    function f10(a11, a12) {
FuzzerInjectionPoint(14);
        a11.name;
FuzzerInjectionPoint(15);
        return v9;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    for (let v15 = 0; v15 < 10; v15++) {
FuzzerInjectionPoint(18);
        Promise["p" + v15] = v15;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v18 = new Promise(f10);
FuzzerInjectionPoint(21);
    const v19 = v18?.constructor;
FuzzerInjectionPoint(22);
    let v20;
FuzzerInjectionPoint(23);
    try { v20 = v19.withResolvers(); } catch (e) {}
FuzzerInjectionPoint(24);
    v19.resolve(f10, f0, v20, f0, f0);
FuzzerInjectionPoint(25);
    return f0;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);
f0(f0);
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(30);
f0();