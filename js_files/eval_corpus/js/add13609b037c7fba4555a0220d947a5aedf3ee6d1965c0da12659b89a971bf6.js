
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Date(-10028);
FuzzerInjectionPoint(2);
v3.setFullYear(-14603);
FuzzerInjectionPoint(3);
function F5(a7, a8) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    const v9 = this?.prototype;
FuzzerInjectionPoint(6);
    try { new v9(v3, a8); } catch (e) {}
FuzzerInjectionPoint(7);
    a7 - a7;
FuzzerInjectionPoint(8);
    this.f = v3;
FuzzerInjectionPoint(9);
}

F5.prototype = F5;

const v12 = new F5();

new F5();

new F5();

function f15() {

}

("name").matchAll();
FuzzerInjectionPoint(17);
class C19 {

    o(a21) {
FuzzerInjectionPoint(19);
        Object.defineProperty(this, "g", { writable: true, configurable: true, enumerable: true, get: Date, set: f15 });
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
new C19();
FuzzerInjectionPoint(23);
const v23 = new C19();
FuzzerInjectionPoint(24);
try { v23.o(v23, v23, v12); } catch (e) {}