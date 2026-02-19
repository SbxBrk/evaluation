
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("source").link().isWellFormed();
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        const v9 = Math.log1p(1e-15);
FuzzerInjectionPoint(5);
        gc({});
FuzzerInjectionPoint(6);
        const v14 = new Uint8ClampedArray(544);
FuzzerInjectionPoint(7);
        v14.join(-1539016377n).includes(v9);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return "source";
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);