
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
        const t5 = [-256,255,1163404567,-9223372036854775808,-1436162129,376180540,-8];
FuzzerInjectionPoint(7);
        t5[Symbol] = f1;
FuzzerInjectionPoint(8);
        [f1];
FuzzerInjectionPoint(9);
        Reflect.apply();
FuzzerInjectionPoint(10);
    } catch(e7) {
FuzzerInjectionPoint(11);
        function f9(a10) {
FuzzerInjectionPoint(12);
            let v11 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(13);
            function f12() {
FuzzerInjectionPoint(14);
                let v13 = /a\S/dvy;
FuzzerInjectionPoint(15);
                ({"length":v13,...v11} = Int16Array);
FuzzerInjectionPoint(16);
                return e7;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            f12();
FuzzerInjectionPoint(19);
            return f0;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        f9();
FuzzerInjectionPoint(22);
        f9();
FuzzerInjectionPoint(23);
        f9();
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    return f0;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);
f0();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);