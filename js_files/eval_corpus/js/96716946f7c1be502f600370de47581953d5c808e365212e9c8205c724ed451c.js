
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Float32Array[1] = Float32Array;
FuzzerInjectionPoint(2);
const v1 = [1.9415470184845791,4.0,1000.0,-4.0,1000.0,-1.0,-52111.12740318,Infinity,1.4259183765595812e+308,0.6980793122527034];
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    v1.shift();
FuzzerInjectionPoint(5);
    v1.length *= 5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Float32Array[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(8);
function f9(a10) {
FuzzerInjectionPoint(9);
    const t8 = ({ [Float32Array]: Uint8Array }).undefined;
FuzzerInjectionPoint(10);
    new t8(Float32Array);
FuzzerInjectionPoint(11);
    return Float32Array;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f9(5);
FuzzerInjectionPoint(14);
f9(Symbol);
FuzzerInjectionPoint(15);
f9();
FuzzerInjectionPoint(16);