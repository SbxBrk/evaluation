
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v5 = [536870912,4];
FuzzerInjectionPoint(5);
    Object.defineProperty(v5, 7, { configurable: true, enumerable: true, value: v5 });
FuzzerInjectionPoint(6);
    for (let [i16, i17] = (() => {
FuzzerInjectionPoint(7);
            class C7 {

            }
FuzzerInjectionPoint(9);
            function f8(a9) {
FuzzerInjectionPoint(10);
                const v10 = a9 >>> a9;
FuzzerInjectionPoint(11);
                v10 >>> v10;
FuzzerInjectionPoint(12);
                const v12 = {};
FuzzerInjectionPoint(13);
                v12[0] = v12;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            try { f8.bind(v5); } catch (e) {}
FuzzerInjectionPoint(16);
            try { f8(v5); } catch (e) {}
FuzzerInjectionPoint(17);
            %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(18);
            return [0, 10];
FuzzerInjectionPoint(19);
        })();

        (() => {
FuzzerInjectionPoint(21);
            i17 !== i17;
FuzzerInjectionPoint(22);
            function f19() {
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
            const t3 = f19.constructor;
FuzzerInjectionPoint(25);
            t3(C1);
FuzzerInjectionPoint(26);
            return i16;
FuzzerInjectionPoint(27);
        })();

        ) {
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    (v5 ?? v5).entries();
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v30 = f4.apply();
FuzzerInjectionPoint(33);
v30 ?? v30;
FuzzerInjectionPoint(34);
f4();
FuzzerInjectionPoint(35);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(36);
f4();