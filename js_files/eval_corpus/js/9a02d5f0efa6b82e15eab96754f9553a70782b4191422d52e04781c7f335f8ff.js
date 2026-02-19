
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array(Uint16Array);
FuzzerInjectionPoint(2);
new Uint16Array(4);
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v5 = [536870912,4];
FuzzerInjectionPoint(5);
    for (let [i9, i10] = (() => {
FuzzerInjectionPoint(6);
            let v7 = 10;
FuzzerInjectionPoint(7);
            v7--;
FuzzerInjectionPoint(8);
            return [0, v7];
FuzzerInjectionPoint(9);
        })();

        (() => {
FuzzerInjectionPoint(11);
            i10 + i10;
FuzzerInjectionPoint(12);
            function f12() {
FuzzerInjectionPoint(13);
                function f13() {
FuzzerInjectionPoint(14);
                }
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            return i9;
FuzzerInjectionPoint(17);
        })();

        ) {
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    v5 ?? v5;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f4();
FuzzerInjectionPoint(23);
f4();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(25);
f4();