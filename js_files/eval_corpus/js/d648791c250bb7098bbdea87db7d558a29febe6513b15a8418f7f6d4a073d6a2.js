
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        [-256,255,1163404567,-9223372036854775808,-1436162129,376180540,-8];
FuzzerInjectionPoint(4);
        Symbol();
FuzzerInjectionPoint(5);
        [Reflect,Reflect,Reflect];
FuzzerInjectionPoint(6);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        Reflect.apply();
FuzzerInjectionPoint(9);
    } catch(e8) {
FuzzerInjectionPoint(10);
        function f10(a11) {
FuzzerInjectionPoint(11);
            let v12 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(12);
            function f13() {
FuzzerInjectionPoint(13);
                let v14 = /a\S/dvy;
FuzzerInjectionPoint(14);
                ({"length":v14,...v12} = Int16Array);
FuzzerInjectionPoint(15);
                return Int16Array;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            f13();
FuzzerInjectionPoint(18);
            return v12;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        f10();
FuzzerInjectionPoint(21);
        f10();
FuzzerInjectionPoint(22);
        f10();
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return f0;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);