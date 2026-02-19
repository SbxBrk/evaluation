
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}

const v4 = new Proxy(C2, Reflect);

const v7 = constructor().Intl.DateTimeFormat;

function f8() {

    function f9() {

        v4.__proto__ = /Uk\xed\xb0\x80/udgiy["exec"]();

        return f8;

    }

    return f9;

}

Object.defineProperty(v7, "valueOf", { enumerable: true, get: f8 });

const v13 = v7();

try { v13.formatRange(v7, v7); } catch (e) {}