
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /x6[\11a]/sgiy;

const v1 = /Cabc|def|ghi/muiy;

function f2(a3, a4, a5, a6) {

    a3.exec(a4);

    async function* f8(a9, a10, a11) {

        yield* a11;

        return a9;

    }

    f8.__defineSetter__;

}

const v13 = f2(v1);

try { v13.m(v13); } catch (e) {}

const v17 = this.d8.debugger;

try { v17.disable(); } catch (e) {}

v17.enable();

f2(v1);

f2(v0);