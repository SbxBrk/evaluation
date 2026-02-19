
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 10;
FuzzerInjectionPoint(2);
for ((() => {
FuzzerInjectionPoint(3);
        const v4 = String.fromCodePoint(65536);
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            let v10 = Date["now"](..."now", undefined, ...v4, eval(v4));
FuzzerInjectionPoint(6);
            v10 = 0;
FuzzerInjectionPoint(7);
        } catch(e11) {
FuzzerInjectionPoint(8);
            Date.parse(e11.stack);
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    })();

    v1--;

    ) {
FuzzerInjectionPoint(13);
}