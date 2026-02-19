
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [15,15,870912396];
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    v2.toSorted();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
let v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
v6.toString = f3;
FuzzerInjectionPoint(7);
v6++;
FuzzerInjectionPoint(8);