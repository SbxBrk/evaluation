
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v7 = -(-12);
FuzzerInjectionPoint(3);
    const v8 = v7 | v7;
FuzzerInjectionPoint(4);
    let a = v8;
FuzzerInjectionPoint(5);
    const v12 = new Int32Array(1);
FuzzerInjectionPoint(6);
    const v13 = v12[0];
FuzzerInjectionPoint(7);
    const v14 = a4 ?? a4;
FuzzerInjectionPoint(8);
    class C15 {

        224 = a5;

        static 8;

        [885466480n];

        [1];

        static [a4];

        static {
FuzzerInjectionPoint(15);
            function f17(a18) {
FuzzerInjectionPoint(16);
                return Proxy;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            this.valueOf = f17;
FuzzerInjectionPoint(19);
            this.valueOf(1).bind();
FuzzerInjectionPoint(20);
        }

    }
FuzzerInjectionPoint(22);
    try { C15.apply(-3, a5); } catch (e) {}
FuzzerInjectionPoint(23);
    const v24 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(24);
    class C25 extends Set {

    }
FuzzerInjectionPoint(26);
    try { v14.toString(); } catch (e) {}
FuzzerInjectionPoint(27);
    try { v13(v8, C25, C15, v24); } catch (e) {}
FuzzerInjectionPoint(28);
    return 885466480n;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f3();
FuzzerInjectionPoint(31);
f3();
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(33);
f3(885466480n, -3, -3);