
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    let v0 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(4);
        [v0,v0,v1,v0] = v0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v4 = Array();
FuzzerInjectionPoint(7);
    v4[295] = 2730;
FuzzerInjectionPoint(8);
    v4[395] = v0;
FuzzerInjectionPoint(9);
    v4.indexOf(2730);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);