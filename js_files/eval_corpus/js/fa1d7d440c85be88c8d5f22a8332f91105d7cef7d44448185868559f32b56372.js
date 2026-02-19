
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("p").localeCompare(4294967295);
FuzzerInjectionPoint(2);
new Array(43280);
FuzzerInjectionPoint(3);
class C6 {

    e = 4294967295;

}
FuzzerInjectionPoint(6);
new C6();
FuzzerInjectionPoint(7);
for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(8);
    v8.valueOf();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
C6[2588481671] = C6;
FuzzerInjectionPoint(11);
4294967295 >= 4294967295;
FuzzerInjectionPoint(12);
for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(13);
}