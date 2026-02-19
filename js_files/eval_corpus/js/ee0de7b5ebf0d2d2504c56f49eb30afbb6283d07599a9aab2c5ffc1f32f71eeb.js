
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        return f4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C5 {

        constructor(a7, a8) {
FuzzerInjectionPoint(8);
            const v9 = [197860115,57842,-14459,-16,1401784937,9223372036854775807,4,32684];
FuzzerInjectionPoint(9);
            const v10 = [4.0,2.4416926229794817e+307,-161.43487268538092,-1000000.0,-5.8832460418098265,Infinity,-1000000000.0,-1.785415885092376e+308];
FuzzerInjectionPoint(10);
            const v11 = [1e-15,646.3763359711004,-1e-15,-1000000000.0,0.4260356469457214,-5.980583245907436,-2.0,-9.471286737353397,865.7145508523545];
FuzzerInjectionPoint(11);
            const v12 = [-0.0];
FuzzerInjectionPoint(12);
            v12[Symbol.hasInstance] = f4;
FuzzerInjectionPoint(13);
            function F15(a17, a18, a19, a20) {
FuzzerInjectionPoint(14);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
                function f21(a22, a23) {
FuzzerInjectionPoint(16);
                    return a22;
FuzzerInjectionPoint(17);
                }
FuzzerInjectionPoint(18);
                a20[Symbol.hasInstance] = f21;
FuzzerInjectionPoint(19);
                a20[7] = a20;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            const v25 = new F15(v9, v11, v11, v11);
FuzzerInjectionPoint(22);
            new F15(v11, v9, v12, v10);
FuzzerInjectionPoint(23);
            new F15(v10, v11, v10, v12);
FuzzerInjectionPoint(24);
            class C28 {

                e = F15;

            }
FuzzerInjectionPoint(27);
            const v29 = new C28();
FuzzerInjectionPoint(28);
            const t27 = v29.e;
FuzzerInjectionPoint(29);
            new t27(v25, v12, v12, v12);
FuzzerInjectionPoint(30);
        }

    }
FuzzerInjectionPoint(32);
    new C5(F0, F0);
FuzzerInjectionPoint(33);
    new C5();
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
new F0(F0, F0);