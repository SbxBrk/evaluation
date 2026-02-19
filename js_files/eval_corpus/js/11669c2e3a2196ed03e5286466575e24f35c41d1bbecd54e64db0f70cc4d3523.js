
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        class C8 {

        }
FuzzerInjectionPoint(6);
        const v9 = C8.toString();
FuzzerInjectionPoint(7);
        v9.replace(v9, a4);
FuzzerInjectionPoint(8);
        this.console.trace(this, f3, f1, f3);
FuzzerInjectionPoint(9);
        return a2;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f3(f3);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(v0, Symbol.toPrimitive, { value: f1 });
FuzzerInjectionPoint(14);
for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(15);
    v16 * v0;
FuzzerInjectionPoint(16);
}