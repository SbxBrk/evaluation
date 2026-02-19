
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    function f7(a8) {
FuzzerInjectionPoint(5);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(6);
            class C14 {

                static [a12];

            }
FuzzerInjectionPoint(9);
            const v15 = C14.toString();
FuzzerInjectionPoint(10);
            v15.replace(v15, a10);
FuzzerInjectionPoint(11);
            this.console.trace();
FuzzerInjectionPoint(12);
            return a3;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        return f9(f9);
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    Object.defineProperty(v6, Symbol.toPrimitive, { value: f7 });
FuzzerInjectionPoint(17);
    for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(18);
        v22 * v6;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new F0();