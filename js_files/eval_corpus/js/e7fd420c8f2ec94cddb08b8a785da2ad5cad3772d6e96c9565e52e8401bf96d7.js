
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
const t0 = -3;
FuzzerInjectionPoint(3);
t0();
FuzzerInjectionPoint(4);
} catch (e) {}
FuzzerInjectionPoint(5);
let v3 = undefined;
FuzzerInjectionPoint(6);
const v4 = {};
FuzzerInjectionPoint(7);
v4.b = v4;
FuzzerInjectionPoint(8);
v3 = v4;
FuzzerInjectionPoint(9);
try { v4(); } catch (e) {}
FuzzerInjectionPoint(10);
-14;
FuzzerInjectionPoint(11);
function* f8(a9, a10, a11) {
FuzzerInjectionPoint(12);
    for (let i14 = 0, i15 = 10;

        (() => {
FuzzerInjectionPoint(14);
            const v16 = i14 < i15;
FuzzerInjectionPoint(15);
            v16 && v16;
FuzzerInjectionPoint(16);
            return v16;
FuzzerInjectionPoint(17);
        })();

        ) {
FuzzerInjectionPoint(19);
        v3 = (yield /Z()D{z}?/mdi);
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f8().next();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(24);
f8();