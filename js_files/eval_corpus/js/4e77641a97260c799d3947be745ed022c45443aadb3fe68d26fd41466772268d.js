
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
function f3(a4) {
FuzzerInjectionPoint(6);
    return F0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v5 = f3.caller;
FuzzerInjectionPoint(9);
const v7 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(10);
const v8 = v7.flat();
FuzzerInjectionPoint(11);
const v9 = [-5.0,-4.0];
FuzzerInjectionPoint(12);
const v11 = ([0.30727188819323914]).join();
FuzzerInjectionPoint(13);
function F13(a15, a16, a17) {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    try { a16.toString(a15, "object", v11); } catch (e) {}
FuzzerInjectionPoint(16);
    a15[1];
FuzzerInjectionPoint(17);
    a16[1];
FuzzerInjectionPoint(18);
    this.g = a15;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new F13(v8, constructor);
FuzzerInjectionPoint(21);
new F13(v11, "object");
FuzzerInjectionPoint(22);
const v23 = new F13(v7, v9);
FuzzerInjectionPoint(23);
const t22 = v23.constructor;
FuzzerInjectionPoint(24);
const v25 = new t22(F13, v9);
FuzzerInjectionPoint(25);
const t24 = v25.g;
FuzzerInjectionPoint(26);
new t24(v2, constructor);
FuzzerInjectionPoint(27);
const v28 = v25.g;
FuzzerInjectionPoint(28);
try { new v28(v28, v5); } catch (e) {}
FuzzerInjectionPoint(29);