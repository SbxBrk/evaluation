
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5(a6, a7) {
FuzzerInjectionPoint(3);
        return 255;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v8 = f5();
FuzzerInjectionPoint(6);
    class C9 {

        static get b() {
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    const v12 = `4294967295${647512162n}1073741824`;
FuzzerInjectionPoint(11);
    let v13;
FuzzerInjectionPoint(12);
    try {
FuzzerInjectionPoint(13);
    const t0 = 647512162n;
FuzzerInjectionPoint(14);
    v13 = t0();
FuzzerInjectionPoint(15);
    } catch (e) {}
FuzzerInjectionPoint(16);
    v13 ?? v13;
FuzzerInjectionPoint(17);
    class C15 {

    }
FuzzerInjectionPoint(19);
    function f16(a17, a18, a19) {
FuzzerInjectionPoint(20);
        return v8;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    const v20 = {};
FuzzerInjectionPoint(23);
    C15.g = 255;
FuzzerInjectionPoint(24);
    f16();
FuzzerInjectionPoint(25);
    return v12;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f1(255, 255, f1);
FuzzerInjectionPoint(28);
f1(255, f1, f1);
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(30);
f1();