
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
Object.defineProperty(C1, "p", { writable: true, value: 46306n });
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
        ("p").substr(a4);
FuzzerInjectionPoint(7);
        function f8(a9, a10) {
FuzzerInjectionPoint(8);
            for (let i13 = 0, i14 = 10;

                (() => {
FuzzerInjectionPoint(10);
                    const v15 = i13 < i14;
FuzzerInjectionPoint(11);
                    v15 && v15;
FuzzerInjectionPoint(12);
                    return v15;
FuzzerInjectionPoint(13);
                })();

                i13++, i14--) {
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            return f8;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        f8(46306n, v5);
FuzzerInjectionPoint(19);
        f8();
FuzzerInjectionPoint(20);
        f8();
FuzzerInjectionPoint(21);
        C1["p"] = v5;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return a4;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f2();
FuzzerInjectionPoint(26);
const v27 = f2(C1, f2);
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(28);
f2(v27, C1);