
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array();
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    let v7;
FuzzerInjectionPoint(4);
    try { v7 = a5(); } catch (e) {}
FuzzerInjectionPoint(5);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
        function f10(a11, a12, a13) {
FuzzerInjectionPoint(7);
            function f14(a15, a16, a17) {
FuzzerInjectionPoint(8);
                function f18() {
FuzzerInjectionPoint(9);
                    function f19() {
FuzzerInjectionPoint(10);
                        return a11;
FuzzerInjectionPoint(11);
                    }
FuzzerInjectionPoint(12);
                    function f20() {
FuzzerInjectionPoint(13);
                        return a17;
FuzzerInjectionPoint(14);
                    }
FuzzerInjectionPoint(15);
                    f19.constructor = f20;
FuzzerInjectionPoint(16);
                    /\u0034KS/mudsgy;
FuzzerInjectionPoint(17);
                    /kaj/mvsy;
FuzzerInjectionPoint(18);
                    /a||bc(ab|cde)*/mdg;
FuzzerInjectionPoint(19);
                    v1.__proto__;
FuzzerInjectionPoint(20);
                    [-1000000000.0,1.6011866033211e+308,-104291.72299290984,8.500365790585164,-0.0,0.44096564134430694,-4.0,0.72123640698892];
FuzzerInjectionPoint(21);
                    [-437348.6536256608,-278707.9059028728,-1.0,729676.2539078989,2.0657394444680247e+307];
FuzzerInjectionPoint(22);
                    [959285.2267341879,-5.734869855786442e+307,-2.7267360729315044e+307,2.539502801991736,1000000000000.0,-848686.0312454336,-1.2570198037663336e+308,418724.63360843854,-86.27102514018566];
FuzzerInjectionPoint(23);
                    return a13;
FuzzerInjectionPoint(24);
                }
FuzzerInjectionPoint(25);
                f18.apply();
FuzzerInjectionPoint(26);
                f18();
FuzzerInjectionPoint(27);
                return a16;
FuzzerInjectionPoint(28);
            }
FuzzerInjectionPoint(29);
            f14(a13, f14, Symbol);
FuzzerInjectionPoint(30);
            f14(Symbol, a11, a13);
FuzzerInjectionPoint(31);
            f14();
FuzzerInjectionPoint(32);
            return a11;
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
        f10(v7, 4, f3);
FuzzerInjectionPoint(35);
        f10();
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    return a5;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f3(4, f3);
FuzzerInjectionPoint(40);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(41);
f3();
FuzzerInjectionPoint(42);