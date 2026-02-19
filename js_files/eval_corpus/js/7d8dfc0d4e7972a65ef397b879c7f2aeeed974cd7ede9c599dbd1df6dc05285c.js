
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends F0 {

}
FuzzerInjectionPoint(6);
function f4(a5) {
FuzzerInjectionPoint(7);
    for (let i8 = 0, i9 = 10;

        i9;

        (() => {
FuzzerInjectionPoint(10);
            const v12 = i9--;
FuzzerInjectionPoint(11);
            if (i9) {
FuzzerInjectionPoint(12);
                const v14 = i8 <= Float32Array;
FuzzerInjectionPoint(13);
                try { Reflect.get(v14, C2); } catch (e) {}
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            const v17 = new Int32Array(i8, v12, a5);
FuzzerInjectionPoint(16);
            try { v17.toLocaleString(a5); } catch (e) {}
FuzzerInjectionPoint(17);
            v17[1867] = v17;
FuzzerInjectionPoint(18);
        })()) {
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return f4;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const t21 = f4(f4);
FuzzerInjectionPoint(23);
t21();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(25);
f4();