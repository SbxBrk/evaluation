
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/J.S[\0]/vg;
FuzzerInjectionPoint(2);
let v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
    [v1,v1,v2,v1] = v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = Array();
FuzzerInjectionPoint(7);
v5[395] = v1;
FuzzerInjectionPoint(8);
v5.indexOf(2730);
FuzzerInjectionPoint(9);