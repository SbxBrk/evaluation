
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = -2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F0();
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
("g").__proto__;
FuzzerInjectionPoint(9);
function f18() {
FuzzerInjectionPoint(10);
    [];
FuzzerInjectionPoint(11);
    class C20 {

    }
FuzzerInjectionPoint(13);
    for (let v21 = 0; v21 < 100; v21++) {
FuzzerInjectionPoint(14);
        new Date();
FuzzerInjectionPoint(15);
        new BigUint64Array(188);
FuzzerInjectionPoint(16);
        C20 >>>= undefined;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    for (let v32 = 0; v32 < 32; v32++) {
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return Set;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f18();
FuzzerInjectionPoint(23);
f18();