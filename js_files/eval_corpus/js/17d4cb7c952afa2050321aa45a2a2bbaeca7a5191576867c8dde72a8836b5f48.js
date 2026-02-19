
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    toString(a2, a3, a4, a5) {

        a5.g = a2;

    }

}

const v6 = new C0();

try { this.escape(v6); } catch (e) {}

const v9 = this.DisposableStack;

const v10 = new v9();

v10.dispose(C0);

try { v10.defer(v9, this, v10, v10, v9); } catch (e) {}