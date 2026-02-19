
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        const t4 = [-256,255,1163404567,-9223372036854775808,-1436162129,376180540,-8];
FuzzerInjectionPoint(6);
        t4[Symbol] = f1;
FuzzerInjectionPoint(7);
        [];
FuzzerInjectionPoint(8);
        Reflect.apply();
FuzzerInjectionPoint(9);
    } catch(e7) {
FuzzerInjectionPoint(10);
        function f9(a10) {
FuzzerInjectionPoint(11);
            let v11 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(12);
            const v12 = new Int16Array();
FuzzerInjectionPoint(13);
            function f13() {
FuzzerInjectionPoint(14);
                let v14 = /a\S/dvy;
FuzzerInjectionPoint(15);
                ({"length":v14,...v11} = v12);
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            f13();
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        f9();
FuzzerInjectionPoint(20);
        f9();
FuzzerInjectionPoint(21);
        f9();
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);