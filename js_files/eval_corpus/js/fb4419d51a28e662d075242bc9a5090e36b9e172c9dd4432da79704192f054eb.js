
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Array(4);
FuzzerInjectionPoint(2);
function F6(a8, a9, a10) {

    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    this.c = a10;
FuzzerInjectionPoint(5);
    this.g = a8;
FuzzerInjectionPoint(6);
    this.d = a10;
FuzzerInjectionPoint(7);
}

const v11 = new F6("bigint", "undefined", "bigint");
FuzzerInjectionPoint(9);
new F6("bigint", F6, "-1024");
FuzzerInjectionPoint(10);
new F6("-1024", "undefined", "undefined");

const v17 = -1000000000000.0;
FuzzerInjectionPoint(12);
v11.g = v17;
FuzzerInjectionPoint(13);
try { v11.toString(-1000.0, -1000000000000.0, 1000000000.0); } catch (e) {}

let v19 = 0;
FuzzerInjectionPoint(15);
while ((() => {

        const v21 = v19 < 30271;

        !v21;
FuzzerInjectionPoint(18);
        return v21;
FuzzerInjectionPoint(19);
    })()) {

    for (const v23 of v5) {

    }

    v19++;

}