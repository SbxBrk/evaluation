
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Array();
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Math.imul(f3, f3);
FuzzerInjectionPoint(5);
for (let v10 = 0; v10 < 100; v10++) {
FuzzerInjectionPoint(6);
    const v17 = {

        valueOf() {
FuzzerInjectionPoint(8);
            try { this(); } catch (e) {}
FuzzerInjectionPoint(9);
            ("dNd").padEnd();
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
}