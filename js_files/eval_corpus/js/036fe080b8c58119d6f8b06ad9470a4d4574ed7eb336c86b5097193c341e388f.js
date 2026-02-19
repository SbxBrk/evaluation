
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 0;
FuzzerInjectionPoint(2);
do {
FuzzerInjectionPoint(3);
    v1++;
FuzzerInjectionPoint(4);
} while (v1 < 1)
FuzzerInjectionPoint(5);
[1073741825,2147483647,8,-1355701431,5];
FuzzerInjectionPoint(6);
const v19 = new Uint16Array(1293);
FuzzerInjectionPoint(7);
for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(8);
    const t7 = 3;
FuzzerInjectionPoint(9);
    t7.valueOf = 10;
FuzzerInjectionPoint(10);
    try { eval("function"); } catch (e) {}
FuzzerInjectionPoint(11);
    v19.join();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);