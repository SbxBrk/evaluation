
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
    [v0,v0,v1,v0] = v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = Array();
FuzzerInjectionPoint(6);
v4[395] = v0;
FuzzerInjectionPoint(7);
v4.indexOf(2730);
FuzzerInjectionPoint(8);