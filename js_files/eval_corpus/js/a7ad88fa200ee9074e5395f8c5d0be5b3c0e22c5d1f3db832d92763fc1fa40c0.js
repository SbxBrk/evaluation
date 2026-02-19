
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 25; v1++) {
FuzzerInjectionPoint(3);
    const v3 = "p" + v1;
FuzzerInjectionPoint(4);
    v0[v3] = v1;
FuzzerInjectionPoint(5);
    const v4 = [1.3898810927626292e+308,548.292357131538,1e-15,-Infinity,0.12217425297018814,-1e-15,1.7976931348623157e+308,5.0,-0.0,310898.12638533465];
FuzzerInjectionPoint(6);
    function f5(a6) {
FuzzerInjectionPoint(7);
        return v3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    v4[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(10);
    try { ("a").normalize(v4); } catch (e) {}
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);