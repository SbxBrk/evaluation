
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
let v6 = 94;
FuzzerInjectionPoint(3);
v6++;
FuzzerInjectionPoint(4);
function f10() {
FuzzerInjectionPoint(5);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(6);
        let v12 = v11 - 10;
FuzzerInjectionPoint(7);
        v12--;
FuzzerInjectionPoint(8);
        v12 << v12;
FuzzerInjectionPoint(9);
        v12 && v12;
FuzzerInjectionPoint(10);
        new Uint16Array(204);
FuzzerInjectionPoint(11);
        let v19 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(12);
        const v21 = new Int16Array();
FuzzerInjectionPoint(13);
        let v23 = undefined;
FuzzerInjectionPoint(14);
        let v24 = /a\S/dvy;
FuzzerInjectionPoint(15);
        v24.a = v24;
FuzzerInjectionPoint(16);
        ({"length":v24,...v19} = v21);
FuzzerInjectionPoint(17);
        v23 = v24;
FuzzerInjectionPoint(18);
        const v26 = {

            get f() {
FuzzerInjectionPoint(20);
            },

        };
FuzzerInjectionPoint(22);
        v26[8];
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f10();
FuzzerInjectionPoint(26);
f10();