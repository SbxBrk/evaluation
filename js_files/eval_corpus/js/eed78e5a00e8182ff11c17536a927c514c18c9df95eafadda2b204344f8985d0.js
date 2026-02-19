
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 512;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    a4 ?? a4;
FuzzerInjectionPoint(5);
    a5 ?? a5;
FuzzerInjectionPoint(6);
    a5 ?? a5;
FuzzerInjectionPoint(7);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(8);
        const v14 = { ...f10 };
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v15 = a4 ?? a4;
FuzzerInjectionPoint(11);
    function f17(a18) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f17.g = f17;
FuzzerInjectionPoint(14);
    Uint16Array.toString = f17;
FuzzerInjectionPoint(15);
    let v19 = 0;
FuzzerInjectionPoint(16);
    do {
FuzzerInjectionPoint(17);
        let v20 = -11452;
FuzzerInjectionPoint(18);
        v20 * 2141;
FuzzerInjectionPoint(19);
        --v20;
FuzzerInjectionPoint(20);
        v19++;
FuzzerInjectionPoint(21);
    } while (v19 < 6)
FuzzerInjectionPoint(22);
    a6 ?? a6;
FuzzerInjectionPoint(23);
    16 > 16;
FuzzerInjectionPoint(24);
    class C30 {

        static [v1] = 16;

        [257];

    }
FuzzerInjectionPoint(28);
    v15 ?? v15;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f3();
FuzzerInjectionPoint(31);
f3();
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(33);
f3();