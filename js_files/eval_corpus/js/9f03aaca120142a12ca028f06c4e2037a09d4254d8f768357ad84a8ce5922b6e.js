
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
    const v3 = ("undefined").fontcolor();
FuzzerInjectionPoint(4);
    const v4 = v3.fixed();
FuzzerInjectionPoint(5);
    const v5 = v0.__proto__;
FuzzerInjectionPoint(6);
    const t3 = "undefined";
FuzzerInjectionPoint(7);
    delete t3[v3];
FuzzerInjectionPoint(8);
    Object.defineProperty(v5, 0, { enumerable: true, value: v4 });
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);