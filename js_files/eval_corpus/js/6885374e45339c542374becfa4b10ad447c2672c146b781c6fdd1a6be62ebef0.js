
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v4 = [536870912,4];
FuzzerInjectionPoint(5);
    Object.defineProperty(v4, 7, { configurable: true, enumerable: true, value: v4 });
FuzzerInjectionPoint(6);
    for (let [i14, i15] = (() => {
FuzzerInjectionPoint(7);
            class C6 {

            }
FuzzerInjectionPoint(9);
            const v7 = C6 / "n";
FuzzerInjectionPoint(10);
            const v8 = v4.length;
FuzzerInjectionPoint(11);
            const t4 = {};
FuzzerInjectionPoint(12);
            t4.a = v8;
FuzzerInjectionPoint(13);
            const v10 = {};
FuzzerInjectionPoint(14);
            v10.a = v8;
FuzzerInjectionPoint(15);
            v10.f = v7;
FuzzerInjectionPoint(16);
            const v11 = {};
FuzzerInjectionPoint(17);
            v11.a = v8;
FuzzerInjectionPoint(18);
            v11.f = v7;
FuzzerInjectionPoint(19);
            v11.c = Uint8Array;
FuzzerInjectionPoint(20);
            const v12 = {};
FuzzerInjectionPoint(21);
            v12.a = v8;
FuzzerInjectionPoint(22);
            v12.f = v7;
FuzzerInjectionPoint(23);
            return [0, 10];
FuzzerInjectionPoint(24);
        })();

        (() => {
FuzzerInjectionPoint(26);
            i15 !== i15;
FuzzerInjectionPoint(27);
            function f17() {
FuzzerInjectionPoint(28);
                return i15;
FuzzerInjectionPoint(29);
            }
FuzzerInjectionPoint(30);
            const t4 = f17.constructor;
FuzzerInjectionPoint(31);
            t4(C2);
FuzzerInjectionPoint(32);
            return i14;
FuzzerInjectionPoint(33);
        })();

        ) {
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    v4 ?? v4;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f3.apply();
FuzzerInjectionPoint(39);
f3();
FuzzerInjectionPoint(40);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(41);
f3();